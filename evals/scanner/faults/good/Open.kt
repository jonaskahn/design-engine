@Composable fun Open(onClick: () -> Unit) {
  IconButton(onClick = onClick) { Icon(Icons.Default.Search, "Search") }
  Button(onClick = onClick) { Icon(Icons.Default.Check, null); Text("Done") }
}
