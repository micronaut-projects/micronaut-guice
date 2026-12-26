import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { CreditCardProcessor } from "./CreditCardProcessor";
import { PayPalCreditCardProcessor } from "./PayPalCreditCardProcessor";

@MicronautTest({ startApplication: false })
export class ImportedClassesTest {

    @Inject private processor!: CreditCardProcessor;

    @Test
    testImportedClassIsBound(): void {
        Assertions.assertTrue(this.processor instanceof PayPalCreditCardProcessor);
    }
}
