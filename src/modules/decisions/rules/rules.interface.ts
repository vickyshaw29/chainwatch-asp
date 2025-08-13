import { ChainEvent } from "../../events/types";

export type RuleResult =
  | { status: "allow" }
  | { status: "flag"; reason: string }
  | { status: "deny"; reason: string };

export type Rule = {
    name: string
    evaluate: (event: ChainEvent) => Promise<RuleResult>
}