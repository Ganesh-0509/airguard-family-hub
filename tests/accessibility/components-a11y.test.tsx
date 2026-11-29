/**
 * AirGuard Family Hub - Automated Component Accessibility (a11y) Tests via axe-core
 */

import React from "react";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import axe from "axe-core";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/Alert";
import { Input } from "@/components/ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { HazardousBanner } from "@/components/aqi/HazardousBanner";

describe("Automated Component Accessibility (a11y) Tests via axe-core", () => {
  it("Button renders with 0 axe accessibility violations", async () => {
    const { container } = render(
      <Button variant="primary" size="md">
        View Action Plan
      </Button>
    );
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("Badge renders with 0 axe accessibility violations", async () => {
    const { container } = render(<Badge variant="danger">HIGH RISK</Badge>);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("Alert and AlertTitle render with 0 axe accessibility violations", async () => {
    const { container } = render(
      <Alert variant="warning">
        <AlertTitle>Warning Advisory</AlertTitle>
        <AlertDescription>High particulate matter detected in your area.</AlertDescription>
      </Alert>
    );
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("Input with label has 0 axe accessibility violations", async () => {
    const { container } = render(
      <div>
        <label htmlFor="test-input">Family Member Name</label>
        <Input id="test-input" placeholder="e.g. Priya" />
      </div>
    );
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("Card renders with 0 axe accessibility violations", async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Air Quality Index</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Current AQI reading is 120.</p>
        </CardContent>
      </Card>
    );
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("HazardousBanner renders with 0 axe accessibility violations during smog alerts", async () => {
    const { container } = render(<HazardousBanner aqi={360} />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
