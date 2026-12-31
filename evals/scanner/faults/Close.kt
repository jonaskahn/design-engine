@Composable fun Close(onClick: () -> Unit) {
  IconButton(onClick = onClick) { Icon(Icons.Default.Close, null) }
}
