import { Singleton } from "java:jakarta.inject";
import { CreditCardProcessor } from "./CreditCardProcessor";

@Singleton
export class PayPalCreditCardProcessor extends CreditCardProcessor {
}
