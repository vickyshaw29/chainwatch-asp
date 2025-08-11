export type ChainEvent = {
    txHash: string 
    logIndex: number 
    blockNumber: number 
    chainId: number 
    eventType: string 
    payload: Record<string, unknown>
}