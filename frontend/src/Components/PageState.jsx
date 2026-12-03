import Spinner from "./Spinner"
import SlowNotice from "./SlowNotice"
import Button from "./Button"

// shows the loading, error or empty message. When there is nothing to complain about it shows the children
const PageState = ({ loading, error, empty, emptyMessage = "Nothing here yet", onRetry, children }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-sm text-muted">
        <Spinner />
        <p>Loading...</p>
        <SlowNotice />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <p className="text-sm text-danger">{error}</p>
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    )
  }

  if (empty) {
    return <p className="py-16 text-center text-sm text-muted">{emptyMessage}</p>
  }

  return children
}

export default PageState
