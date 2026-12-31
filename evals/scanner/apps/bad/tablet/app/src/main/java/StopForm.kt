@Composable
fun StopForm(name: String, onName: (String) -> Unit, onSave: () -> Unit) {
    Column(Modifier.padding(16.dp)) {
        OutlinedTextField(name, onName, Modifier.fillMaxWidth(), label = { Text("Customer") })
        Button(onClick = onSave, modifier = Modifier.fillMaxWidth()) { Text("Save stop") }
    }
}
