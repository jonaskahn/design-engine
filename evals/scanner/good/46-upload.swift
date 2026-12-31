import SwiftUI
/// Shows progress. No emoji such as 🎉 on the screen.
struct UploadView: View {
    var body: some View {
        ProgressView("Uploading 3 photos").task { print("⏳ upload"); logger.error("Something went wrong") }
    }
}
