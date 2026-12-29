import { AbstractModule } from "java:com.google.inject";
import { CreditCardProcessor } from "./CreditCardProcessor";
import { PayPalCreditCardProcessor } from "./PayPalCreditCardProcessor";

export class CreditCardProcessorModule extends AbstractModule {

    override configure(): void {
        this.bind(CreditCardProcessor).to(PayPalCreditCardProcessor);
    }
}
