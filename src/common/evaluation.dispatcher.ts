type EvaluationHandler = (eventId: string) => Promise<void>

let handler: EvaluationHandler | null = null

export function registerEvaluationHandler(fn: EvaluationHandler) {
    handler = fn
}

export async function dispatchEvaluation(eventId: string) {
    if(!handler) return

    setImmediate(()=>{
        handler!(eventId).catch(console.error)
    })
}