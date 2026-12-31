@Composable
fun Home(wide: Boolean, tab: Int, onTab: (Int) -> Unit) {
    if (wide) WideNavigationRail { tabs.forEach { RailItem(it) } }
    else ShortNavigationBar { tabs.forEach { BarItem(it) } }
}
