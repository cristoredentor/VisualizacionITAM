# Genera datos SIMULADOS con la misma estructura que los archivos del examen.
# Los valores son aproximados/ficticios: sirven para practicar el código, no para citar.
set.seed(2026)
dir.create("data", showWarnings = FALSE)

# ---------- ENDUTIH nacional 2015-2024 (personas) ----------
Año <- 2015:2024
inet <- c(62.4, 65.5, 71.3, 74.3, 80.6, 84.1, 88.6, 93.1, 97.0, 100.2) * 1e6
cel  <- c(77.7, 81.0, 80.7, 83.1, 86.5, 88.2, 91.7, 93.8, 97.2, 100.6) * 1e6
comp <- c(55.7, 47.0, 45.3, 45.0, 44.3, 38.0, 38.5, 38.9, 38.6, 39.0) * 1e6
urb  <- c(70.4, 72.9, 76.0, 77.2, 81.0, 83.0, 84.0, 85.4, 85.5, 86.0)
rur  <- c(34.9, 36.0, 39.2, 40.6, 47.7, 50.4, 56.5, 62.3, 66.0, 68.5)
fact <- inet / inet[10]
edades <- c(De6a11 = 10.1, De12a17 = 13.4, De18a24 = 14.6, De25a34 = 17.6,
            De35a44 = 16.3, De45a54 = 13.9, De55a64 = 9.0) * 1e6
crec <- c(1.05, 0.95, 0.85, 0.80, 0.70, 0.62, 0.50)   # los mayores crecen más
E <- sapply(seq_along(edades), function(j) round(edades[j] * fact^(1 / crec[j]) ))
colnames(E) <- names(edades)
endutih <- data.frame(
  Año = Año,
  Computadora = round(comp), Celular = round(cel), InetTot = round(inet),
  InetMujeres = round(inet * c(0.508, 0.510, 0.511, 0.512, 0.513, 0.513, 0.514, 0.515, 0.515, 0.516)),
  PenInetUrbano = urb, PenInetRural = rur,
  E, check.names = FALSE)
con <- file("data/Endutih2024v2.csv", encoding = "latin1")
write.csv(endutih, con, row.names = FALSE)

# ---------- ENDUTIH por entidad 2024 ----------
ent <- c("AGUASCALIENTES","BAJA CALIFORNIA","BAJA CALIFORNIA SUR","CAMPECHE","COAHUILA DE ZARAGOZA",
  "COLIMA","CHIAPAS","CHIHUAHUA","CIUDAD DE MÉXICO","DURANGO","GUANAJUATO","GUERRERO","HIDALGO",
  "JALISCO","MEXICO","MICHOACAN DE OCAMPO","MORELOS","NAYARIT","NUEVO LEON","OAXACA","PUEBLA",
  "QUERETARO DE ARTEAGA","QUINTANA ROO","SAN LUIS POTOSI","SINALOA","SONORA","TABASCO","TAMAULIPAS",
  "TLAXCALA","VERACRUZ DE IGNACIO DE LA LLAVE","YUCATAN","ZACATECAS")
pob <- c(1.37,3.48,0.77,0.88,2.97,0.69,5.20,3.56,8.55,1.71,5.84,3.34,2.94,7.85,16.06,4.50,1.85,1.18,
         5.52,3.96,6.30,2.29,1.75,2.70,2.88,2.80,2.27,3.38,1.28,7.39,2.22,1.58) * 1e6
tasa <- c(84,90,91,78,87,85,58,86,92,79,80,65,76,86,85,73,82,80,90,62,74,85,86,76,84,88,75,84,78,70,80,76) / 100
tasa <- pmin(0.95, tasa + rnorm(32, 0, 0.01))
endutih_ent <- data.frame(ENTIDAD = ent, Poblacion = round(pob),
  Internet = round(pob * tasa),
  Celular = round(pob * pmin(0.97, tasa + runif(32, 0.03, 0.09))),
  Computadora = round(pob * (tasa - runif(32, 0.38, 0.48))))
write.csv(endutih_ent, "data/EndutihEntidad2024.csv", row.names = FALSE, fileEncoding = "UTF-8")

# ---------- Registros QoS (redes móviles) ----------
n <- 400
tec <- sample(c(" LTE", " EV-DO", " HSPA+", " UMTS", " EDGE", " GPRS"), n, TRUE,
              prob = c(.38, .10, .20, .14, .10, .08))
base_baj <- c(" LTE" = 22, " EV-DO" = 3.1, " HSPA+" = 9.5, " UMTS" = 4.2, " EDGE" = 0.35, " GPRS" = 0.08)
base_rtt <- c(" LTE" = 55, " EV-DO" = 140, " HSPA+" = 90, " UMTS" = 120, " EDGE" = 380, " GPRS" = 650)
modelo <- sample(c("Galaxy S23", "iPhone 14", "Moto G84", "Redmi Note 12", "Pixel 7", "Honor X8"), n, TRUE)
qos <- data.frame(
  Operador = sample(c("Telcel", "AT&T", "Movistar", "Altán"), n, TRUE, prob = c(.55, .22, .15, .08)),
  "Tipo de Red" = tec, Modelo = modelo,
  "Tasa de bajada" = round(pmax(0.02, base_baj[tec] * rlnorm(n, 0, 0.35)), 2),
  "Tasa de subida" = round(pmax(0.01, base_baj[tec] * 0.35 * rlnorm(n, 0, 0.4)), 2),
  "Tasa de perdida" = round(pmax(0, rnorm(n, c(1.2, 0.8, 2.1, 1.5, 0.9, 1.8)[match(modelo, unique(modelo))], 0.5)), 2),
  RTTAvg = round(base_rtt[tec] * rlnorm(n, 0, 0.25)),
  check.names = FALSE)
write.csv(qos, "data/RegistrosQoS2.csv", row.names = FALSE)

# ---------- Ventas: presupuesto TV, influencer y ventas (como el Tableau del final) ----------
n <- 600
TV <- round(runif(n, 10, 100))
ventas <- data.frame(
  TV = TV,
  Radio = round(TV * 0.2 + rnorm(n, 0, 4), 2),
  Social.Media = round(abs(TV * 0.03 + rnorm(n, 0, 1.2)), 2),
  Influencer = sample(c("Mega", "Macro", "Micro", "Nano"), n, TRUE),
  Sales = round(3.56 * TV + rnorm(n, 0, 1), 2))
ventas$Sales[c(17, 333)] <- c(220, 110)          # dos atípicos como en la dispersión del examen
write.csv(ventas, "data/VentasTV.csv", row.names = FALSE)

# ---------- Archivos reales del curso ----------
file.copy("../../../EvolXtores-Moore.csv", "data/EvolXtoresMoore.csv", overwrite = TRUE)
file.copy("../../../ArchivosSegundoExamen/ArchivosExamen/NodosLadaFb.csv", "data/NodosLadaFb.csv", overwrite = TRUE)
file.copy("../../../ArchivosSegundoExamen/ArchivosExamen/AristasLadaFb.csv", "data/AristasLadaFb.csv", overwrite = TRUE)
file.copy("mx_simple.geojson", "data/MapaMexico.geojson", overwrite = TRUE)
cat("ok\n")
