import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.provideContent

class NextStopWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) = provideContent {
        Column(GlanceModifier.fillMaxSize().appWidgetBackground().cornerRadius(android.R.dimen.system_app_widget_background_radius).padding(16.dp)) {
            Row(GlanceModifier.cornerRadius(8.dp)) { Text("Next stop") }
        }
    }
}
