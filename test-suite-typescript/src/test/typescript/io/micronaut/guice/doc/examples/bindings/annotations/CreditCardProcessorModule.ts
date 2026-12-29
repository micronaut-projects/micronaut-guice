import { CheckoutCreditCardProcessor } from "./CheckoutCreditCardProcessor";
import { CreditCardProcessor } from "./CreditCardProcessor";
import { GoogleCheckout } from "./GoogleCheckout";
import { PayPal } from "./PayPal";
import { PayPalCreditCardProcessor } from "./PayPalCreditCardProcessor";
// tag::class[]
import { AbstractModule, Provides } from "java:com.google.inject";

export class CreditCardProcessorModule extends AbstractModule {

    override configure(): void {
        // This uses the optional `annotatedWith` clause in the `bind()` statement
        this.bind(CreditCardProcessor)
            .annotatedWith(PayPal)
            .to(PayPalCreditCardProcessor);
    }

    // This uses binding annotation with a @Provides method
    @Provides
    @GoogleCheckout
    provideCheckoutProcessor(processor: CheckoutCreditCardProcessor): CreditCardProcessor {
        return processor;
    }
}
// end::class[]
