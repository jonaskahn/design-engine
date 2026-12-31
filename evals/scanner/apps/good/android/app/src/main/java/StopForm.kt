@Composable
fun StopForm(name: String, onName: (String) -> Unit, onSave: () -> Unit) {
    Column(Modifier.widthIn(max = 480.dp).padding(16.dp)) {
        OutlinedTextField(name, onName, Modifier.fillMaxWidth(), label = { Text("Customer") })
        Button(onClick = onSave, modifier = Modifier.fillMaxWidth()) { Text("Save stop") }
    }
}
