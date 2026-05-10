import { test, expect } from '@playwright/test';

test.describe('Playwright 102 Assignment - TestMu AI Playground', async() => {

  // Test Scenario 1
  test('Simple Form Demo Validation', async ({ page, baseURL }) => {
    // 1. Open TestMu AI Selenium Playground
    await page.goto(`${baseURL}`);

    // 2. Click Simple Form Demo
    await page.getByText('Simple Form Demo').click();

    // 3. Validate URL contains simple-form-demo
    await expect(page).toHaveURL(/simple-form-demo/);

    const message = "Welcome to TestMu AI";    
    await page.fill("//input[@id='user-message']", "Welcome to TestMu AI");
    await page.waitForTimeout(2000);
    
    await page.locator("#showInput").click();

    // 7. Validate same message in right panel under Your Message
    await expect(page.locator('#message')).toHaveText(message);
  });

// Test Scenario 2
  test('Drag & Drop Sliders', async ({ page, baseURL }) => {
    // 1. Open playground and click Drag Drop Sliders
    await page.goto(`${baseURL}`);
    await page.getByText('Drag & Drop Sliders').click();

    // 2. Select slider with default 15
    const firstSlider = page.locator("//input[@value='15']");

    const sliderBox = await firstSlider.boundingBox();

    if (sliderBox) {
      await firstSlider.hover({ force: true });
      await page.mouse.down();

      const targetX = sliderBox.x + sliderBox.width * 0.93;
      await page.mouse.move(
        targetX,
        sliderBox.y + sliderBox.height / 2,  { steps: 20 }
      );

      await page.mouse.up();
    }

    // 3. Validate range value shows 95
    const valueDisplay = page.locator("//output[@id='rangeSuccess']");
    await expect(valueDisplay).toContainText('95');
  });


// Test Scenario 3
  test('Form Validation and Submit', async ({ page, baseURL }) => {
    // 1. Open playground and click Input Form Submit
    await page.goto(`${baseURL}`);
    await page.getByText('Input Form Submit').click();

    // 2. Click Submit without filling anything
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.waitForTimeout(3000);

    // 3. Capture browser validation message from Name field
    const nameField = page.locator('#name');

    const validationMessage = await nameField.evaluate(
      (el: HTMLInputElement) => el.validationMessage
    );

    console.log('Validation message:', validationMessage);

    // Assert error message
    expect(validationMessage).toContain('Please fill out this field.');

    // 4. Fill required fields
    await page.fill("#name", "Nithish S");
    await page.fill("#inputPassword4", "Qwerty@13");
    await page.fill("#inputEmail4", "nithishsridar001@gmail.com");
    await page.fill("#company", "xyz");
    await page.fill("#websitename", "hero.com");
    await page.fill("#inputCity", "Bengaluru");
    await page.fill("#inputZip", "560001");

    // 5. Select country
    await page.selectOption("//select[@name='country']", {
      value: "US"
    });

    await page.locator('#inputAddress1').fill('MG Road');
    await page.locator('#inputAddress2').fill('Near Metro');
    await page.locator('#inputState').fill('Karnataka');

    // 6. Submit form
    await page.getByRole('button', { name: 'Submit' }).click();

    // 7. Validate success message
    await expect(
      page.locator(
        'text=Thanks for contacting us, we will get back to you shortly.'
      )
    ).toBeVisible();
  });

});