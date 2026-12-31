struct Rounds: View {
    @Environment(\.horizontalSizeClass) private var width
    var body: some View {
        if width == .regular { NavigationSplitView { StopList() } detail: { StopDetail() } } else { StopList() }
    }
}

final class Host: UIView {
    static let shared = Host(frame: UIScreen.main.bounds)
    let analytics = UIDevice.current.userInterfaceIdiom == .pad ? "ipad" : "iphone"
}
