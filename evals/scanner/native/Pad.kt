@Composable
fun TightCard() {
    Card(modifier = Modifier.fillMaxWidth()) {
        Column(Modifier.padding(4.dp)) { Text("Tight") }
    }
}
