suppressMessages({library(jsonlite)})
main <- function() {
  labs <- fromJSON("labs.json", simplifyVector = FALSE)
  src <- normalizePath("lab_helpers.R"); dd <- normalizePath("data")
  which_code <- commandArgs(TRUE)[1]
  only <- commandArgs(TRUE)[2]
  for (l in labs) {
    if (l$mode != "r") next
    if (!is.na(only) && l$id != only) next
    rm(list = ls(globalenv()), envir = globalenv())
    owd <- getwd(); base::setwd(dd)
    e <- new.env(); sys.source(src, envir = e)
    for (n in ls(e, all.names = TRUE)) assign(n, get(n, e), globalenv())
    code <- l[[which_code]]
    grDevices::pdf(NULL)
    err <- capture.output(out <- capture.output(ok <- .run(code)), type = "message")
    chk <- .check(vapply(l$checks, function(c) c[[1]], ""))
    grDevices::dev.off()
    base::setwd(owd)
    cat(sprintf("%-8s run=%s  %d/%d  %s\n", l$id, ok, sum(chk), length(chk),
        paste(vapply(l$checks[!chk], function(c) c[[2]], ""), collapse = " | ")))
    if (!ok || !is.na(only)) cat("   MSG:", paste(tail(err, 6), collapse = " / "), "\n")
  }
}
main()
