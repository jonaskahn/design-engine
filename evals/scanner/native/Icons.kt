OutlinedTextField(value = query, onValueChange = onChange, label = { Text("Search") })
TextField(value = query, onValueChange = onChange,
    placeholder = { Text("Search") }, leadingIcon = { Icon(Icons.Default.Search, null) })
TopAppBar(title = { Text("Files") }, actions = {
    TextButton(onClick = save) { Text("Save") }
    TextButton(onClick = open) { Icon(Icons.Default.OpenInNew, null); Text("Open") }
})
DialogHeader { TextButton(onClick = close) { Text("Close") } }
Button(onClick = save) { Text("Save") }
