
import {test,expect,chromium} from "@playwright/test"

test("frame ",async()=>
{
  const browser = await chromium.launch(
        {headless: false}
     );

       const context     =  await browser.newContext();
       const page  =  await context.newPage();
       await page.goto("https://ui.vision/demo/webtest/frames/");
       const totalFrames = page.frames();
       console.log("Total Frames=>"+ totalFrames.length);
       const frame = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"});


         // Approach 1

       if(frame)
       {
        frame.locator("//*[@name='mytext1']").fill("Hello");
       }
       else
       {
       console.log("Frame is not availble");
       }
      await page.waitForTimeout(5000);


      // Approach 2

      const secondFrame =    page.frameLocator("[src='frame_2.html']");
      await secondFrame.locator("//*[@name='mytext2']").fill("second Frame");
      await page.waitForTimeout(5000);


      // Inner frame

     console.log("In the Inside of Inner Frame");

     const frame3 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3"}); 
    
     if(frame3)
     {
      frame3.locator("//*[@name='mytext3']").fill("I am in Frame 3");
      
      const iframe    = frame3.childFrames();
      const radio     = iframe[0].getByLabel("I am a human");
      await radio.click();

      await page.waitForTimeout(5000);

     }



    }
)







