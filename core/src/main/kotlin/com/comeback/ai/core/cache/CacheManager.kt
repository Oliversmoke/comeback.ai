package com.comeback.ai.core.cache

import com.comeback.ai.core.cache.CacheKeyBuilder
import com.comeback.ai.core.config.CacheConfig
import com.comeback.ai.core.database.redis.RedisClient
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

interface CacheManager {
    suspend fun <T : Any> get(key: String, clazz: kotlin.reflect.KClass<T>): T?
    suspend fun <T : Any> set(key: String, value: T, ttlSeconds: Long? = null)
    suspend fun delete(key: String)
    suspend fun exists(key: String): Boolean
    suspend fun invalidatePattern(pattern: String)
    fun <T : Any> getSync(key: String, clazz: kotlin.reflect.KClass<T>): T?
    fun <T : Any> setSync(key: String, value: T, ttlSeconds: Long? = null)
}

class RedisCacheManager(
    private val redis: RedisClient,
    private val config: CacheConfig
) : CacheManager {
    private val json = Json { ignoreUnknownKeys = true; encodeDefaults = true }

    private fun vk(key: String): String {
        val p = CacheKeyBuilder.prefix()
        return if (key.startsWith(p)) key else CacheKeyBuilder.buildKey(key)
    }

    override suspend fun <T : Any> get(key: String, clazz: kotlin.reflect.KClass<T>): T? {
        return getSync(key, clazz)
    }

    override suspend fun <T : Any> set(key: String, value: T, ttlSeconds: Long?) {
        setSync(key, value, ttlSeconds)
    }

    override suspend fun delete(key: String) {
        redis.del(vk(key))
    }

    override suspend fun exists(key: String): Boolean {
        return redis.exists(vk(key))
    }

    override suspend fun invalidatePattern(pattern: String) {
        val searchPattern = "${CacheKeyBuilder.prefix()}$pattern"
        val keys = redis.use { it.keys(searchPattern) }
        keys.forEach { redis.del(it) }
    }

    override fun <T : Any> getSync(key: String, clazz: kotlin.reflect.KClass<T>): T? {
        val cached = redis.get(vk(key)) ?: return null
        return try {
            @Suppress("UNCHECKED_CAST")
            json.decodeFromString(clazz as kotlinx.serialization.KSerializer<T>, cached) as T
        } catch (e: Exception) {
            null
        }
    }

    override fun <T : Any> setSync(key: String, value: T, ttlSeconds: Long?) {
        val serialized = json.encodeToString(value)
        redis.set(vk(key), serialized, ttlSeconds ?: config.defaultTtlSeconds)
    }
}
