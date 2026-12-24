plugins {
    id("java-library")
    id("io.micronaut.build.internal.typescript")
}

description = "Test Suite for testing and documenting the Guice integration"

repositories {
    mavenCentral()
}

dependencies {
    // The annotation processors of the TypeScript sources
    typescriptCompiler(projects.micronautGuiceProcessor)

    testImplementation("io.micronaut:micronaut-context-typescript")

    testImplementation(projects.micronautGuice)
    testImplementation(mn.micronaut.runtime)
    testImplementation(mnTest.micronaut.test.junit5)

    testRuntimeOnly(mnLogging.logback.classic)
    testRuntimeOnly(mnTest.junit.jupiter.engine)
    testRuntimeOnly(mnTest.junit.platform.suite)
}

tasks.withType<Test>().configureEach {
    useJUnitPlatform()
}
