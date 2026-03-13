Feature: Reserva de puestos de parqueadero
  Como usuario del Smart-Riwi Parking
  Quiero reservar un puesto
  Para asegurar mi lugar al llegar

  Scenario: Reserva exitosa cuando hay disponibilidad
    Given que el parqueadero tiene puestos disponibles
    When el usuario intenta reservar un puesto
    Then el sistema debe confirmar la reserva
    And reducir el número de puestos disponibles en 1