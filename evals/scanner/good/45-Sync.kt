package app.sync

import android.util.Log

/* The old row had a 🚀 and "Something went wrong" as its title. */
class Sync(private val api: Api) {
    fun run() {
        Log.d("Sync", "🚀 started (${api.name})")
        // never say "Trusted by 10,000 teams" here
        if (!api.ready()) throw IllegalStateException("Invalid value")
        println("✅ done")
    }
}
