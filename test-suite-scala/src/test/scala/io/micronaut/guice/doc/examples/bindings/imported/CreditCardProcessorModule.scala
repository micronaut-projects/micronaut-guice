package io.micronaut.guice.doc.examples.bindings.imported

import com.google.inject.AbstractModule

class CreditCardProcessorModule extends AbstractModule:

  override protected def configure(): Unit =
    bind(classOf[CreditCardProcessor]).to(classOf[PayPalCreditCardProcessor])
