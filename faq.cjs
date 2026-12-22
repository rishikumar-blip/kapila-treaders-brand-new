const topics = {
 index: ['How can we help?', [
  ['Which appliances do you repair?', 'We repair ACs, fridges, washing machines and microwave ovens. Pick your appliance under Services to see common problems.'],
  ['Can I book a home visit?', 'Yes. Tap Book a Visit and send your area and the problem on WhatsApp. The shop will confirm the time and visit fee.'],
  ['Can I buy a part without booking a repair?', 'Yes, you can buy a part on its own. Send a photo of the old part and your model number so we can check the price and stock.'],
  ['Where is your shop?', 'We’re near Metro Pillar 683 in Uttam Nagar, New Delhi. Open Contact Us and tap Get Directions for the route.']
 ]],
 services: ['Booking a repair', [
  ['Do you visit my area?', 'Send your area and PIN code on WhatsApp. We’ll check whether a technician can visit your address.'],
  ['Can I get a visit today?', 'It depends on your area and the visits already booked. Call the shop to ask for the next free time.'],
  ['How much will the repair cost?', 'The price depends on the problem and any parts needed. Ask about the visit fee first and the full cost before work starts.'],
  ['Is my booking confirmed when I fill in the form?', 'Sending a request does not book a time. Wait for the shop to confirm your visit by phone or WhatsApp.'],
  ['How do I change my visit time?', 'Call or message the shop with your name and booked time. Tell us when you’re free so we can check another time.']
 ]],
 parts: ['Finding the right spare part', [
  ['How do I know which part will fit?', 'Send a clear photo of your appliance’s model label. A photo of the old part also helps us check the size and shape.'],
  ['What if I don’t know the part name?', 'Tell us which appliance you have and what stopped working. Send a photo if you have one so we can help identify the part.'],
  ['How can I check the price and stock?', 'Tap Ask on WhatsApp under the part you need. Add your model number and send the message before you visit.'],
  ['Will my part look exactly like the picture?', 'The pictures are examples. The shape, size or plug may be different for your model.']
 ]],
 ac: ['AC repair and cooling', [
  ['Why is my AC running but not cooling?', 'A dirty filter, poor airflow or low gas can cause this. A technician can check the cause before you pay for a gas refill.'],
  ['Why is water dripping from my AC?', 'A blocked drain pipe can make water drip indoors. Tell us where the water comes out and when it starts.'],
  ['Does every AC service need a gas refill?', 'No, a regular cleaning does not always need extra gas. If the gas is low, ask the technician to check for a leak.'],
  ['What if the outdoor fan is not turning?', 'Tell us if the indoor unit still blows air and whether the room gets cool. This helps the technician know what to check during the visit.']
 ]],
 washer: ['Washing machine repair', [
  ['Why is water left in the drum after a wash?', 'A blocked drain or a faulty pump may stop water from flowing out. Tell us if the machine also stops before the spin cycle.'],
  ['Why are my clothes still wet after spinning?', 'The clothes may have bunched up on one side, or the drum may be spinning too slowly. Let us know if this happens with small loads too.'],
  ['Why is my washing machine leaking?', 'Water may leak from the door seal, a hose or the pump. Tell us where you see water and whether it appears during washing or draining.'],
  ['What if my washing machine shows an error code?', 'Send a photo of the code and the model number. Tell us if the machine stopped while filling, washing or spinning.']
 ]],
 fridge: ['Fridge repair and cooling', [
  ['Why is my freezer cold but the fridge is warm?', 'Cold air may not be reaching the fridge section. Ice around the vents or a fan problem can block the airflow.'],
  ['Why is ice building up inside my fridge?', 'A loose door seal can let warm air in. Tell us if ice forms near the door, on the back wall or inside the freezer.'],
  ['Why does my fridge keep clicking?', 'An occasional click can be normal. If it clicks often and stops cooling, a technician can check the part that starts the compressor.'],
  ['Can you help me find a new fridge door seal?', 'Send the fridge model number and a photo of the door. Tell us whether you need the seal for the freezer or the main door.']
 ]],
 oven: ['Microwave oven repair', [
  ['Why does my microwave run but not heat food?', 'The light and plate can work even when a heating part fails. A technician can check which part needs repair.'],
  ['Why is the glass plate not turning?', 'The ring under the plate, the centre support or the motor may be worn. Tell us if the plate jerks, makes noise or stays still.'],
  ['Can I buy a glass plate on its own?', 'Yes, you can ask for just the plate. Send your model number and the width of the old plate from one edge to the other.'],
  ['What if the microwave door won’t close?', 'The door hook or hinge may be damaged. Send a photo of the door and the model number so we can check which part fits.']
 ]]
}
module.exports = function faq(id) {
 const [title, questions] = topics[id]
 return '<section class="wrap block faq"><small>Common questions</small><h2>'+title+'</h2>'+
 questions.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</section>'
}
