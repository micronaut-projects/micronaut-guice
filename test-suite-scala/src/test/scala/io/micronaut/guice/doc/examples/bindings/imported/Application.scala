package io.micronaut.guice.doc.examples.bindings.imported

import io.micronaut.guice.annotation.Guice
import io.micronaut.runtime.Micronaut

// tag::guice[]
@Guice(
  modules = Array(classOf[CreditCardProcessorModule]),
  classes = Array(classOf[PayPalCreditCardProcessor])
)
// end::guice[]
class Application

object Application:

  def main(args: Array[String]): Unit =
    Micronaut.run(classOf[Application], args*)
