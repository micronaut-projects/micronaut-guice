import { CreditCardProcessorModule } from "./CreditCardProcessorModule";
// tag::imports[]
import { Guice } from "java:io.micronaut.guice.annotation";
// end::imports[]

// tag::class[]
@Guice({ modules: [CreditCardProcessorModule] }) // <1>
export class Application {
}
// end::class[]
