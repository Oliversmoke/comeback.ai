package com.comeback.ai.subscription

import com.comeback.ai.core.config.AppConfig
import com.comeback.ai.core.di.coreModule
import com.comeback.ai.core.plugin.configurePlugins
import com.comeback.ai.core.security.JwtService
import com.comeback.ai.core.security.RateLimiter
import com.comeback.ai.subscription.routes.SubscriptionRoutes
import io.ktor.server.application.Application
import io.ktor.server.engine.embeddedServer
import io.ktor.server.netty.Netty
import io.ktor.server.routing.routing
import org.koin.core.context.startKoin
import org.koin.ktor.plugin.Koin

fun main() {
    val appConfig = AppConfig.load()
    startKoin { modules(coreModule) }
    embeddedServer(Netty, port = 8094, host = appConfig.app.host) {
        module(appConfig)
    }.start(wait = true)
}

fun Application.module(appConfig: AppConfig) {
    install(Koin) { modules(coreModule) }
    val jwtService = JwtService(appConfig)
    val rateLimiter = RateLimiter(appConfig)
    configurePlugins(appConfig, jwtService, rateLimiter)
    routing { SubscriptionRoutes().register(this) }
}
