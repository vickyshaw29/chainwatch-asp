import { ChainEvent } from "../../events/types";
import { amountRule } from "../rules/amount.rule";
import { RuleResult } from "../rules/rules.interface";
import { velocityRule } from "../rules/velocity.rule";

const rules = [amountRule, velocityRule];

export async function runRules(event: ChainEvent): Promise<RuleResult> {
  for (const rule of rules) {
    const result = await rule.evaluate(event);

    if (result.status === "deny") {
      return result;
    }

    if (result.status == "flag") {
      return result;
    }
  }

  return { status: "allow" };
}
