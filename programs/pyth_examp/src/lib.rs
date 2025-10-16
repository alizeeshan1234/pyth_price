use anchor_lang::prelude::*;

declare_id!("Ac2RPcXtgqjtUqtvu2qnur2JwAvXsk26YMUzTBe19MpJ");

mod instructions;

use crate::instructions::pyth_price::*;

#[program]
pub mod pyth_examp {

    use super::*;

    pub fn fetch_price(ctx: Context<FetchPrice>) -> Result<()> {
        ctx.accounts.fetch_price_handler()
    }
}
