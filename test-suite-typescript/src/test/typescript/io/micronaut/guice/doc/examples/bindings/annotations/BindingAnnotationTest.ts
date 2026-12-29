import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { CheckoutCreditCardProcessor } from "./CheckoutCreditCardProcessor";
import { CreditCardProcessor } from "./CreditCardProcessor";
import { GoogleCheckout } from "./GoogleCheckout";
import { PayPal } from "./PayPal";
import { PayPalCreditCardProcessor } from "./PayPalCreditCardProcessor";

@MicronautTest({ startApplication: false })
export class BindingAnnotationTest {

    @Inject @PayPal private paypalProcessor!: CreditCardProcessor;
    @Inject @GoogleCheckout private checkoutProcessor!: CreditCardProcessor;

    @Test
    testInjectWithQualifiers(): void {
        Assertions.assertTrue(this.checkoutProcessor instanceof CheckoutCreditCardProcessor);
        Assertions.assertTrue(this.paypalProcessor instanceof PayPalCreditCardProcessor);
    }
}
