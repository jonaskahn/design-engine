package app.tasks

import androidx.compose.foundation.layout.padding
import androidx.compose.material3.*

@Composable
fun TaskScaffold(onBack: () -> Unit, tasks: List<Task>) {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(stringResource(R.string.tasks)) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = stringResource(R.string.back))
                    }
                },
            )
        },
    ) { inner ->
        LazyColumn(contentPadding = inner) {
            items(tasks) { task ->
                ListItem(headlineContent = { Text(task.title) }, supportingContent = { Text(task.due) })
                HorizontalDivider()
            }
        }
    }
}
