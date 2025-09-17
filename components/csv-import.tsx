"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import Papa from "papaparse"
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Alert,
  AlertTitle,
  Collapse,
  IconButton,
} from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"

interface CSVData {
  [key: string]: string
}

interface CSVImportProps {
  requiredFields: string[]
  onDataParsed: (data: CSVData[]) => void
}

const CSVImport: React.FC<CSVImportProps> = ({ requiredFields, onDataParsed }) => {
  const [csvData, setCsvData] = useState<CSVData[]>([])
  const [error, setError] = useState<string | null>(null)
  const [openAlert, setOpenAlert] = useState(false)

  const isIncomplete = useCallback(
    (row: CSVData) => {
      return requiredFields.some((field) => !row[field])
    },
    [requiredFields],
  )

  const handleParse = (results: Papa.ParseResult<CSVData>) => {
    if (results.errors.length > 0) {
      setError("Erreur lors de la lecture du fichier CSV.")
      setOpenAlert(true)
      return
    }

    const parsedData = results.data.filter((row) => Object.keys(row).length > 0)

    if (parsedData.length === 0) {
      setError("Le fichier CSV est vide ou ne contient pas de données valides.")
      setOpenAlert(true)
      return
    }

    const incompleteRows = parsedData.filter(isIncomplete)

    if (incompleteRows.length > 0) {
      setError(
        `Certaines lignes sont incomplètes. Veuillez vérifier les champs obligatoires : ${requiredFields.join(", ")}.`,
      )
      setOpenAlert(true)
      return
    }

    setCsvData(parsedData)
    onDataParsed(parsedData)
    setError(null)
    setOpenAlert(false)
  }

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: handleParse,
        encoding: "UTF-8",
      })
    },
    [], // Removed handleParse from dependencies
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

  return (
    <Box>
      <Box {...getRootProps()} sx={{ border: "1px dashed grey", p: 3, textAlign: "center", cursor: "pointer" }}>
        <input {...getInputProps()} />
        {isDragActive ? (
          <Typography>Déposez le fichier ici ...</Typography>
        ) : (
          <Typography>Glissez-déposez un fichier CSV ici, ou cliquez pour sélectionner un fichier</Typography>
        )}
      </Box>

      <Collapse in={openAlert}>
        <Alert
          severity="error"
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => {
                setOpenAlert(false)
              }}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
          sx={{ mb: 2 }}
        >
          <AlertTitle>Erreur</AlertTitle>
          {error}
        </Alert>
      </Collapse>

      {csvData.length > 0 && (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                {Object.keys(csvData[0]).map((header) => (
                  <TableCell key={header}>{header}</TableCell>
                ))}
                <TableCell>Incomplet</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {csvData.map((row, index) => (
                <TableRow key={index} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                  {Object.values(row).map((value, index) => (
                    <TableCell key={index}>{value}</TableCell>
                  ))}
                  <TableCell>{isIncomplete(row) ? "Oui" : "Non"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  )
}

export default CSVImport
