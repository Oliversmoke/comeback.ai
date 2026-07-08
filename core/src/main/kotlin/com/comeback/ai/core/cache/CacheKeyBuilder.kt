package com.comeback.ai.core.cache

object CacheKeyBuilder {
    private var appVersion: String? = null

    fun init(version: String) {
        appVersion = version
    }

    fun version(): String {
        return appVersion ?: System.getenv("APP_VERSION") ?: "0.0.0"
    }

    fun buildKey(key: String): String {
        return "v${version()}:$key"
    }

    fun stripVersion(key: String): String {
        return key.replace(Regex("^v[\\w.\\-]+:"), "")
    }

    fun prefix(): String {
        return "v${version()}:"
    }

    fun isVersionMatch(key: String): Boolean {
        return key.startsWith(prefix())
    }
}
