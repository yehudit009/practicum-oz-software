import "./App.css"
import React, { useEffect, useState } from "react"
import EmployeeCard from "./componnents/EmployeeCard"
import type { Employee } from "./employeeInterface"
import {
  Heading,
  Button,
  Input,
  Checkbox,
  Stack,
  HStack,
  SimpleGrid,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  useToast,
} from "@chakra-ui/react"

function App() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)

  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null)
  const [name, setName] = useState("")
  const [role, setRole] = useState("")
  const [isActive, setIsActive] = useState(true)

  const { isOpen, onOpen, onClose } = useDisclosure()
  const toast = useToast()
  const API_URL = "http://localhost:3000/employees"

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      const res = await fetch(API_URL)
      const data = await res.json()
      setEmployees(data)
      setLoading(false)
    } catch (err) {
      console.error(err)
      setLoading(false)
    }
  }

  const openAddDrawer = () => {
    setCurrentEmployee(null)
    setName("")
    setRole("")
    setIsActive(true)
    onOpen()
  }

  const openEditDrawer = (emp: Employee) => {
    setCurrentEmployee(emp)
    setName(emp.name)
    setRole(emp.role)
    setIsActive(emp.isActive)
    onOpen()
  }

  const saveEmployee = async () => {
    if (currentEmployee) {
      const updated = { ...currentEmployee, name, role, isActive }
      await fetch(`${API_URL}/${currentEmployee.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      })
      toast({
        title: "Employee updated.",
        description: `${name} was updated successfully.`,
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      })
    } else {
      const newEmp = { name, role, isActive }
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEmp),
      })
      toast({
        title: "Employee added.",
        description: `${name} was added successfully.`,
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      })
    }
    fetchEmployees()
    onClose()
  }

  const deleteEmployee = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" })
    fetchEmployees()
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className="App">
      <Heading mb={4}>Employees</Heading>

      {/* כפתורים */}
      <HStack spacing={4} mb={4}>
        <Button colorScheme="teal" onClick={openAddDrawer}>
          Add Employee
        </Button>
      </HStack>

      {/* רשימת עובדים */}
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
        {employees.map((emp) => (
          <EmployeeCard
            key={emp.id}
            employee={emp}
            onDelete={deleteEmployee}
            onEdit={() => openEditDrawer(emp)}
          />
        ))}
      </SimpleGrid>

      {/* Drawer להוספה/עריכה */}
      <Drawer placement="right" onClose={onClose} isOpen={isOpen} size="sm">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>{currentEmployee ? "Edit Employee" : "Add Employee"}</DrawerHeader>

          <DrawerBody>
            <Stack spacing={4}>
              <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />
              <Checkbox isChecked={isActive} onChange={(e) => setIsActive(e.target.checked)}>
                Active
              </Checkbox>
            </Stack>
          </DrawerBody>

          <DrawerFooter>
            <Button colorScheme="teal" mr={3} onClick={saveEmployee}>
              Save
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

export default App
