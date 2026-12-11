// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Type definitions for @three-ws/x402-fetch/wallet

export function privateKeyToWallet(pk: string | Uint8Array): {
	address: string;
	signTypedData(typedData: unknown): Promise<string>;
};
