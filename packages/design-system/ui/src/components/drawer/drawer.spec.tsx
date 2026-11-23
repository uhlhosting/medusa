import { render, screen } from "@testing-library/react"
import * as React from "react"

import { Drawer } from "./drawer"

describe("Drawer", () => {
  it("should give the header close button an accessible name", () => {
    render(
      <Drawer open>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Edit store</Drawer.Title>
          </Drawer.Header>
          <Drawer.Body>Body</Drawer.Body>
        </Drawer.Content>
      </Drawer>
    )

    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument()
  })
})
