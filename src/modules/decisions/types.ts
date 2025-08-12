export type DecisionStatus = "allow" | "flag" | "deny"

export type Decision = {
    eventId: string 
    status: DecisionStatus
    reason: string
}

export type DecisionRow = {
    id: string 
    event_id: string 
    status: string 
    reason: string 
    created_at: string 
}