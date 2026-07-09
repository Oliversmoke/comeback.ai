package com.comeback.ai.gateway

import com.comeback.ai.core.CoreApplication
import com.comeback.ai.core.config.AppConfig
import com.comeback.ai.core.di.coreModule
import com.comeback.ai.core.security.JwtService
import com.comeback.ai.gateway.routes.GatewayRoutes
import io.ktor.server.application.Application
import io.ktor.server.engine.embeddedServer
import io.ktor.server.netty.Netty
import io.ktor.server.routing.routing
import org.koin.core.context.startKoin
import org.koin.ktor.plugin.Koin

fun main() {
    val appConfig = AppConfig.load()
    startKoin {
        modules(coreModule)
    }
    embeddedServer(Netty, port = appConfig.app.port, host = appConfig.app.host) {
        module()
    }.start(wait = true)
}

fun Application.module() {
    install(Koin) {
        modules(coreModule)
    }
    routing {
        GatewayRoutes().register(this)
    }
}
