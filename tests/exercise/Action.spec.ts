
import {test,expect, chromium, Locator} from "@playwright/test"


// input check boxes

test("Alert", async()=>
{
    
    const browser =   await chromium.launch(
        {headless:false}
     );
    const context   = await browser.newContext();
    const page      = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    const firstName  = await   page.getByPlaceholder("Enter Name");
    

    expect(firstName).toBeVisible();
    expect(firstName).toBeEnabled();
    console.log("maxlength => "+await firstName.getAttribute("maxlength"));
    const maxlength:string | null  =  await firstName.getAttribute("maxlength");
    expect(maxlength).toBe("15");
    await  firstName.fill("Sekhar");
    const enteredValue = await firstName.inputValue();
    console.log("Enter Value =>"+await firstName.inputValue());
    expect(enteredValue).toBe("Sekhar");
    await page.waitForTimeout(4000);


}
)

test("radio buttons",async() =>
{

    const browser =   await chromium.launch(
        {headless:false}
     );
    const context   = await browser.newContext();
    const page      = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
   
    const male_radio:Locator =  page.locator("//*[@id='male']");
    
    await male_radio.check();
    
    await page.waitForTimeout(4000);
    
    console.log("Is Selected"+ await male_radio.isChecked());

    await  page.waitForTimeout(4000);
    
})


test("check box",async()=>
{
 
    const browser =   await chromium.launch(
        {headless:false}
     );
    
    const context   = await browser.newContext();
    const page      = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    const days =["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const loc:Locator[]   = days.map((x)=>  page.getByLabel(x));
     
    console.log("lenght"+loc.length);

    for(const x of loc)
    {
      await  x.check();
      await page.waitForTimeout(500);
    }


}

)


test("Drop Downs",async()=>
{
    const browser =   await chromium.launch(
        {headless:false}
     );
    const context   = await browser.newContext();
    const page      = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    
    const dropdown =  page.locator("//*[@id='country']");

    await  dropdown.selectOption("India");
    await page.waitForTimeout(3000);

    dropdown.selectOption({label:"Canada"});
    await page.waitForTimeout(3000);

     const allText:string[] = await dropdown.allTextContents();

     for(let text of allText)
     {
      console.log("text => "+ text);
     }

}
)


test("text",async()=>
{

    const browser =   await chromium.launch(
        {headless:false}
     );
    
    const context   = await browser.newContext();
    const page      = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dropdown =  page.locator("//*[@id='country']");

    console.log("textContent => "+ await dropdown.textContent());

    console.log("Inner Html => "+ await dropdown.innerText());

    console.log("************All Text Content******************");

    console.log("All TextContext => "+ await dropdown.allTextContents());
    

}
)


test.only("mouse actions",async()=>
{
    const browser =   await chromium.launch(
        {headless:false}
     );
    
    const context   = await browser.newContext();
    const page      = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");


    // const button2 = page.getByRole("button",{ name:"Copy Text"});

    // await button2.dblclick({button:"left"});


   const source = page.locator("//*[@id='draggable']");
   const target = page.locator("//*[@id='droppable']");

   source.dragTo(target);

    await page.waitForTimeout(4000);



}
)


