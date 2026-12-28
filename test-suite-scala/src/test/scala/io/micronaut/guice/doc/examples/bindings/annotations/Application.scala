package io.micronaut.guice.doc.examples.bindings.annotations

// tag::imports[]
import io.micronaut.guice.annotation.Guice
import io.micronaut.runtime.Micronaut
// end::imports[]

// tag::class[]
@Guice(modules = Array(classOf[CreditCardProcessorModule])) // <1>
class Application

object Application:

  def main(args: Array[String]): Unit =
    Micronaut.run(classOf[Application], args*)
// end::class[]
