package com.metasora.screenutils

import android.view.WindowManager
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise

class ScreenBrightnessModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = NAME

    @ReactMethod
    fun setBrightness(brightness: Float) {
        reactContext.currentActivity?.runOnUiThread {
            val window = reactContext.currentActivity?.window ?: return@runOnUiThread
            val params = window.attributes
            params.screenBrightness = brightness.coerceIn(-1f, 1f)
            window.attributes = params
        }
    }

    @ReactMethod
    fun getBrightness(promise: Promise) {
        val activity = reactContext.currentActivity
        if (activity == null) {
            promise.resolve(0.5f)
            return
        }
        activity.runOnUiThread {
            val brightness = activity.window?.attributes?.screenBrightness ?: 0.5f
            promise.resolve(brightness)
        }
    }

    @ReactMethod
    fun resetBrightness() {
        reactContext.currentActivity?.runOnUiThread {
            val window = reactContext.currentActivity?.window ?: return@runOnUiThread
            val params = window.attributes
            params.screenBrightness = WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE
            window.attributes = params
        }
    }

    companion object {
        const val NAME = "ScreenBrightness"
    }
}
