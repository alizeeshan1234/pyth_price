import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { PythExamp } from "../target/types/pyth_examp";
import { PublicKey } from "@solana/web3.js";

describe("pyth_examp", () => {

  let provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const SOLUSDC = new PublicKey("7UVimffxr9ow1uXYxsr4LHAcV58mLzhmwaeKvJ1pjLiE");

  const program = anchor.workspace.pythExamp as Program<PythExamp>;

  it("Fetch Sol Price", async () => {
    const tx = await program.methods.fetchPrice().accountsPartial({
      signer: provider.wallet.publicKey,
      priceUpdateAccount: SOLUSDC,
    }).signers([provider.wallet.payer]).rpc();

    console.log(`Transaction Signature: ${tx}`);
  })
});
