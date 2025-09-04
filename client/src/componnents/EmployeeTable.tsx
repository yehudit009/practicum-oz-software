import React, { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { SimpleGrid, Button, Spinner, Alert, AlertIcon, Stack, HStack,} from "@chakra-ui/react"
import EmployeeCard from "./EmployeeCard"
import type { Employee } from "../employeeInterface"

interface Props {
  apiUrl: string
  onDelete: (id: number) => void
  onEdit: (emp: Employee) => void
  setHasError: (val: boolean) => void
}

function EmployeesTable({ apiUrl, onDelete, onEdit, setHasError }: Props) {
  const { data: employees, isLoading, isError, refetch } = useQuery<Employee[]>({
    queryKey: ["employees"],
    queryFn: async () => {
      const res = await fetch(apiUrl)
      if (!res.ok) throw new Error("Failed to fetch employees")
      return res.json()
    },
  })
  useEffect(() => {
    setHasError(isError)
  }, [isError])
  if (isLoading) {
    return (
      <Stack align="center" mt={10}>
        <Spinner size="xl" color="teal.500" />
      </Stack>
    )
  }
  if (isError) {
    return (
      <Alert status="error" mt={4} flexDirection="column" alignItems="flex-start">
        <AlertIcon />
        Error loading employees.
        <Button mt={2} size="sm" onClick={() => refetch()} colorScheme="blue">
          Try Again
        </Button>
      </Alert>
    )
  }

  return (
    <>
      <HStack mb={4}>
        <Button onClick={() => refetch()} colorScheme="blue">
          Refresh
        </Button>
      </HStack>

      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
        {employees?.map((emp) => (
          <EmployeeCard
            key={emp.id}
            employee={emp}
            onDelete={onDelete}
            onEdit={() => onEdit(emp)}
          />
        ))}
      </SimpleGrid>
    </>
  )
}

export default EmployeesTable
