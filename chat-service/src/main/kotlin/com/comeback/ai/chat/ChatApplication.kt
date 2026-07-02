package com.comeback.ai.chat

import com.comeback.ai.chat.routes.ChatRoutes
import com.comeback.ai.chat.websocket.ChatWebSocketHandler
import com.comeback.ai.core.config.AppConfig
import com.comeback.ai.core.di.coreModule
import com.comeback.ai.core.plugin.configurePlugins
import com.comeback.ai.core.security.JwtService
import com.comeback.ai.core.security.RateLimiter
import io.ktor.server.application.Application
import io.ktor.server.engine.embeddedServer
import io.ktor.server.netty.Netty
import io.ktor.server.routing.routing
import org.koin.core.context.startKoin
import org.koin.ktor.plugin.Koin

fun main() {
    val appConfig = AppConfig.load()
    startKoin { modules(coreModule) }
    embeddedServer(Netty, port = 8083, host = appConfig.app.host) {
        module(appConfig)
    }.start(wait = true)
}

fun Application.module(appConfig: AppConfig) {
    install(Koin) { modules(coreModule) }
    val jwtService = JwtService(appConfig)
    val rateLimiter = RateLimiter(appConfig)
    configurePlugins(appConfig, jwtService, rateLimiter)
    routing {
        ChatRoutes().register(this)
        ChatWebSocketHandler().register(this)
    }
}
