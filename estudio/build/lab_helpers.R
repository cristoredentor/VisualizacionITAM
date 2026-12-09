.g   <- function(p) if (inherits(p, "ggplot")) vapply(p$layers, function(l) class(l$geom)[1], "") else character()
.has <- function(p, geom) any(.g(p) == geom)
.st  <- function(p) vapply(p$layers, function(l) class(l$stat)[1], "")
.pos <- function(p) vapply(p$layers, function(l) class(l$position)[1], "")
.map <- function(p, a) {
  m <- p$mapping[[a]]
  if (is.null(m)) for (l in p$layers) if (!is.null(l$mapping[[a]])) { m <- l$mapping[[a]]; break }
  if (is.null(m)) "" else rlang::as_label(m)
}
.lab <- function(p, a) {
  L <- tryCatch(ggplot2::get_labs(p), error = function(e) p$labels)
  x <- L[[a]]; if (is.null(x)) "" else paste(as.character(x), collapse = " ")
}
.coord <- function(p) class(p$coordinates)[1]
.scale <- function(p, a) { s <- p$scales$get_scales(a); if (is.null(s)) "" else class(s)[1] }
`%||%` <- function(a, b) if (is.null(a)) b else a
setwd <- function(dir) { message("(setwd ignorado: en el laboratorio los archivos ya están en el directorio de trabajo)"); invisible(getwd()) }
.run <- function(code) {
  exprs <- tryCatch(parse(text = code, keep.source = FALSE), error = function(e) {
    cat("Error de sintaxis: ", conditionMessage(e), "\n", sep = "", file = stderr()); NULL })
  if (is.null(exprs)) return(invisible(FALSE))
  for (i in seq_along(exprs)) {
    ok <- withCallingHandlers(
      tryCatch({
        r <- withVisible(eval(exprs[[i]], envir = globalenv()))
        if (r$visible) print(r$value)
        TRUE
      }, error = function(e) {
        cat("Error: ", conditionMessage(e), "\n", sep = "", file = stderr()); FALSE }),
      warning = function(w) { cat("Aviso: ", conditionMessage(w), "\n", sep = "", file = stderr()); invokeRestart("muffleWarning") },
      message = function(m) { cat(conditionMessage(m), file = stderr()); invokeRestart("muffleMessage") })
    if (!ok) { cat("(Se detuvo en la expresión ", i, " de ", length(exprs), ")\n", sep = "", file = stderr()); return(invisible(FALSE)) }
  }
  invisible(TRUE)
}
.check <- function(exprs) vapply(exprs, function(e) tryCatch(isTRUE(eval(parse(text = e), envir = globalenv())), error = function(err) FALSE), logical(1), USE.NAMES = FALSE)
