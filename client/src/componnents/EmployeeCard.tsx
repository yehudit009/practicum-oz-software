import React, { useState } from "react"
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Heading,
  Text,
  Badge,
  Stack,
  IconButton,
  Avatar,
  Collapse,
  Box,
} from "@chakra-ui/react"
import { DeleteIcon, EditIcon, ChevronDownIcon, ChevronUpIcon } from "@chakra-ui/icons"
import type { Employee } from "../employeeInterface"

interface Props {
  employee: Employee
  onDelete: (id: number) => void
  onEdit: () => void
}

function EmployeeCard({ employee, onDelete, onEdit }: Props) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card variant="outline" mb={4}>
      <CardHeader>
        <Stack direction="row" align="center" justify="space-between">
          <Stack direction="row" align="center" spacing={3}>
            <Avatar name={employee.name} />
            <Heading size="md" onClick={() => setIsOpen(!isOpen)} cursor="pointer">
              {employee.name}
            </Heading>
          </Stack>
          <IconButton
            aria-label={isOpen ? "Collapse" : "Expand"}
            icon={isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
            size="sm"
            variant="ghost"
            onClick={() => setIsOpen(!isOpen)}
          />
        </Stack>
      </CardHeader>

      <Collapse in={isOpen} animateOpacity>
        <CardBody>
          <Box mb={2}>
            <Text>Role: {employee.role}</Text>
            <Badge colorScheme={employee.isActive ? "green" : "red"}>
              {employee.isActive ? "Active" : "Inactive"}
            </Badge>
          </Box>
        </CardBody>
      </Collapse>

      <CardFooter>
        <Stack direction="row" spacing={2}>
          <IconButton
            aria-label="Delete"
            icon={<DeleteIcon />}
            colorScheme="red"
            onClick={() => onDelete(employee.id)}
          />
          <IconButton
            aria-label="Edit"
            icon={<EditIcon />}
            colorScheme="teal"
            onClick={onEdit}
          />
        </Stack>
      </CardFooter>
    </Card>
  )
}

export default EmployeeCard
