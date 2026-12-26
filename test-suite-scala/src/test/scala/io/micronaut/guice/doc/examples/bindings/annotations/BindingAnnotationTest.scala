package io.micronaut.guice.doc.examples.bindings.annotations

import io.micronaut.test.extensions.junit5.annotation.MicronautTest
import org.junit.jupiter.api.Assertions.assertInstanceOf
import org.junit.jupiter.api.Test

@MicronautTest(startApplication = false)
class BindingAnnotationTest(
  @PayPal paypalProcessor: CreditCardProcessor,
  @GoogleCheckout checkoutProcessor: CreditCardProcessor
):

  @Test
  def testInjectWithQualifiers(): Unit =
    assertInstanceOf(classOf[CheckoutCreditCardProcessor], checkoutProcessor)
    assertInstanceOf(classOf[PayPalCreditCardProcessor], paypalProcessor)
