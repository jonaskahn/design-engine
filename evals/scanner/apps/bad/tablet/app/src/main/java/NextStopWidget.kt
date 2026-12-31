import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.provideContent

class NextStopWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) = provideContent {
        Column(GlanceModifier.fillMaxSize().background(GlanceTheme.colors.surface).cornerRadius(12.dp).padding(16.dp)) {
            Text("Next stop")
        }
    }
}
