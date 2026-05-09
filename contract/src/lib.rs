#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String};

#[contracttype]
#[derive(Clone)]
pub struct Shift {
    pub id: u32,
    pub employee: Address,
    pub start_time: u64,
    pub end_time: u64,
    pub role: String,
    pub active: bool,
}

#[contracttype]
pub enum DataKey {
    Admin,
    ShiftCount,
    Shift(u32),
}

#[contract]
pub struct RotaPrimeContract;

#[contractimpl]
impl RotaPrimeContract {
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().persistent().set(&DataKey::ShiftCount, &0u32);
    }

    pub fn add_shift(
        env: Env,
        employee: Address,
        start_time: u64,
        end_time: u64,
        role: String,
    ) -> u32 {
        employee.require_auth();

        let count: u32 = env
            .storage()
            .persistent()
            .get(&DataKey::ShiftCount)
            .unwrap_or(0);
        let id = count + 1;

        let shift = Shift {
            id,
            employee,
            start_time,
            end_time,
            role,
            active: true,
        };

        env.storage().persistent().set(&DataKey::Shift(id), &shift);
        env.storage().persistent().set(&DataKey::ShiftCount, &id);

        id
    }

    pub fn get_shift(env: Env, id: u32) -> Shift {
        env.storage()
            .persistent()
            .get(&DataKey::Shift(id))
            .expect("shift not found")
    }

    pub fn get_count(env: Env) -> u32 {
        env.storage()
            .persistent()
            .get(&DataKey::ShiftCount)
            .unwrap_or(0)
    }

    pub fn deactivate_shift(env: Env, id: u32) {
        let admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("not initialized");
        admin.require_auth();

        let mut shift: Shift = env
            .storage()
            .persistent()
            .get(&DataKey::Shift(id))
            .expect("shift not found");
        shift.active = false;
        env.storage().persistent().set(&DataKey::Shift(id), &shift);
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env};

    #[test]
    fn test_add_and_get_shift() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, RotaPrimeContract);
        let client = RotaPrimeContractClient::new(&env, &contract_id);

        let admin = Address::generate(&env);
        let employee = Address::generate(&env);

        client.initialize(&admin);

        let id = client.add_shift(
            &employee,
            &1_000_000u64,
            &1_008_000u64,
            &String::from_str(&env, "Engineer"),
        );

        assert_eq!(id, 1);
        assert_eq!(client.get_count(), 1);

        let shift = client.get_shift(&1u32);
        assert_eq!(shift.employee, employee);
        assert_eq!(shift.id, 1);
        assert!(shift.active);
    }

    #[test]
    fn test_deactivate_shift() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, RotaPrimeContract);
        let client = RotaPrimeContractClient::new(&env, &contract_id);

        let admin = Address::generate(&env);
        let employee = Address::generate(&env);

        client.initialize(&admin);
        client.add_shift(
            &employee,
            &1_000_000u64,
            &1_008_000u64,
            &String::from_str(&env, "Manager"),
        );
        client.deactivate_shift(&1u32);

        let shift = client.get_shift(&1u32);
        assert!(!shift.active);
    }

    #[test]
    fn test_multiple_shifts() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, RotaPrimeContract);
        let client = RotaPrimeContractClient::new(&env, &contract_id);

        let admin = Address::generate(&env);

        client.initialize(&admin);

        for i in 0..5u32 {
            let employee = Address::generate(&env);
            client.add_shift(
                &employee,
                &(1_000_000u64 + i as u64 * 86_400),
                &(1_008_000u64 + i as u64 * 86_400),
                &String::from_str(&env, "Operator"),
            );
        }

        assert_eq!(client.get_count(), 5);
    }
}
