import { Rule } from "./rules.interface";
import { ChainEvent } from "../../events/types";

export const amountRule: Rule = {
  name: "amountRule",
  async evaluate(event: ChainEvent) {
    const rawAmount = event.payload?.amountRule;
    const amount = Number(rawAmount);

    if (!amount || isNaN(amount)) {
      return { status: "allow" };
    }
    if (amount > 100) {
      return {
        status: "flag",
        reason: "deposit amount exceeds threshold",
      };
    }

    return { status: "allow" };
  },
};
