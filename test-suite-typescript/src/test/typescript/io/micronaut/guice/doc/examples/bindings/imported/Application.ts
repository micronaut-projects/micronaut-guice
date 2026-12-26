import { Guice } from "java:io.micronaut.guice.annotation";
import { CreditCardProcessorModule } from "./CreditCardProcessorModule";
import { PayPalCreditCardProcessor } from "./PayPalCreditCardProcessor";

// tag::guice[]
@Guice({
    modules: [CreditCardProcessorModule],
    classes: [PayPalCreditCardProcessor]
})
// end::guice[]
export class Application {
}
