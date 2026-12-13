export function Actions() {
  return <>
    <input aria-label="Find messages" type="search" />
    <label><Search /> <input type="search" /></label>
    <dialog><header><button>Close</button></header><button>Close</button></dialog>
    <nav><button>Back</button><button><ArrowLeft />Back</button></nav>
    <div role="toolbar">
      <button onClick={() => save()}>Save</button>
      <button><Filter />Filter</button>
    </div>
    <button>Save</button>
  </>;
}
