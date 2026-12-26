package io.micronaut.guice.doc.examples.bindings.imported

import io.micronaut.test.extensions.junit5.annotation.MicronautTest
import org.junit.jupiter.api.Assertions.assertInstanceOf
import org.junit.jupiter.api.Test

@MicronautTest(startApplication = false)
class ImportedClassesTest(processor: CreditCardProcessor):

  @Test
  def testImportedClassIsBound(): Unit =
    assertInstanceOf(classOf[PayPalCreditCardProcessor], processor)
