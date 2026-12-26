package io.micronaut.guice.doc.examples.bindings.annotations

// tag::class[]
import com.google.inject.{AbstractModule, Provides}

class CreditCardProcessorModule extends AbstractModule:

  override protected def configure(): Unit =
    // This uses the optional `annotatedWith` clause in the `bind()` statement
    bind(classOf[CreditCardProcessor])
      .annotatedWith(classOf[PayPal])
      .to(classOf[PayPalCreditCardProcessor])

  // This uses binding annotation with a @Provides method
  @Provides
  @GoogleCheckout
  def provideCheckoutProcessor(processor: CheckoutCreditCardProcessor): CreditCardProcessor =
    processor
// end::class[]
